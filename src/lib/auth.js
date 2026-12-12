import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const mongoUrl = process.env.MONGODB_URL || "mongodb://localhost:27017";
const dbName = process.env.DB_NAME || "pizzahub";

// Reuse MongoClient across Next.js hot reloads in development
const globalForMongo = globalThis;
const client = globalForMongo.__pizzaHubMongoClient || new MongoClient(mongoUrl);
if (process.env.NODE_ENV !== "production") {
  globalForMongo.__pizzaHubMongoClient = client;
}

const db = client.db(dbName);
const authUrl = (process.env.BETTER_AUTH_URL || "http://localhost:3000")
  .trim()
  .replace(/\/+$/, "");

export const auth = betterAuth({
  baseURL: authUrl,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || process.env.CLIENT_ID,
      clientSecret:
        process.env.GOOGLE_CLIENT_SECRET || process.env.CLIENT_SECRET,
    },
  },
  user: {
    modelName: "users",
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: true,
      },
      isBlocked: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      businessName: {
        type: "string",
        required: false,
        defaultValue: "",
        input: true,
      },
      subscriptionPlan: {
        type: "string",
        required: false,
        defaultValue: "free",
        input: false,
      },
      subscriptionExpiresAt: {
        type: "date",
        required: false,
        input: false,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Never allow public sign-up to assign admin role
          const requestedRole = user.role;
          const safeRole =
            requestedRole === "vendor" ? "vendor" : "customer";
          return {
            data: {
              ...user,
              role: safeRole,
              isBlocked: false,
              subscriptionPlan: "free",
            },
          };
        },
      },
    },
  },
  plugins: [
    jwt({
      jwt: {
        issuer: authUrl,
        audience: authUrl,
        expirationTime: "1h",
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role || "customer",
          isBlocked: Boolean(user.isBlocked),
          subscriptionPlan: user.subscriptionPlan || "free",
        }),
      },
    }),
  ],
  trustedOrigins: [
    authUrl,
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL?.trim().replace(/\/+$/, ""),
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
    "http://localhost:3000",
  ].filter(Boolean),
});
