import { describe, it, expect, vi } from "vitest"
import { getDogImage } from "../controllers/dogController"
import * as service from "../services/dogService"

describe("dogController", () => {

  it("returns success true and data", async () => {

    vi.spyOn(service, "getRandomDogImage")
      .mockResolvedValue({
        imageUrl: "mock.jpg",
        status: "success"
      })

    const req = {}

    const res = {
      json: vi.fn()
    }

    await getDogImage(req as any, res as any)

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      data: {
        imageUrl: "mock.jpg",
        status: "success"
      }
    })

  })

})