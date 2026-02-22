import { describe, it, expect, vi } from "vitest"
import request from "supertest"

// MOCK ENNEN IMPORTTIA
vi.mock("../controllers/dogController", () => ({
  getDogImage: (_req:any, res:any) => {
    res.json({
      success: true,
      data: { imageUrl: "mock.jpg", status: "success" }
    })
  }
}))

import app from "../index"

describe("dogRoutes", () => {

  it("returns 200 and success true", async () => {

    const res = await request(app).get("/api/dogs/random")

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data.imageUrl).toContain("mock.jpg")

  })

})