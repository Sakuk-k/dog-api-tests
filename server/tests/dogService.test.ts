
import { describe, it, expect, vi } from "vitest"
import { getRandomDogImage } from "../services/dogService"

describe("dogService", () => {

  it("returns image url and success", async () => {

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        message: "mock-url.jpg",
        status: "success"
      })
    }) as any

    const result = await getRandomDogImage()

    expect(result.imageUrl).toBe("mock-url.jpg")
    expect(result.status).toBe("success")
    expect(fetch).toHaveBeenCalledTimes(1)
  })

})

it("throws error if response not ok", async () => {

  global.fetch = vi.fn().mockResolvedValue({
    ok: false,
    status: 500
  }) as any

  await expect(getRandomDogImage())
    .rejects
    .toThrow("Failed to fetch dog image")
})