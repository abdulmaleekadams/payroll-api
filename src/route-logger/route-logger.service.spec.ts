import { Test, TestingModule } from "@nestjs/testing";
import { RouteLoggerService } from "./route-logger.service";

describe("RouteLoggerService", () => {
  let service: RouteLoggerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RouteLoggerService],
    }).compile();

    service = module.get<RouteLoggerService>(RouteLoggerService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
