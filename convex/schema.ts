import { Table } from "convex-helpers/server";
import { typedV } from "convex-helpers/validators";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const schema = defineSchema({});

export default schema;

export const vv = typedV(schema);
