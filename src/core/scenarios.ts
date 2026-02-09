// Logic for switching states (Success / Error, etc.)
export type Scenario = "default" | "success" | "error";

let currentScenario: Scenario = "default";

export function getScenario(): Scenario {
  return currentScenario;
}

export function setScenario(scenario: Scenario): void {
  currentScenario = scenario;
}
