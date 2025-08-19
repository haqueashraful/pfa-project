import { Hono } from "hono";
import { handle } from "hono/vercel";




const app = new Hono().basePath("/api");

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const routes = app
    .get("/hello", (c) => {
        return c.text("Hello, World!");
    })


export type AppType  = typeof routes;