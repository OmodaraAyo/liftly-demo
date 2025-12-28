declare module "usastatecitylist" {
  interface USAStateCityList {
    GetState(): string[];
    GetCities(state: string): string[];
  }

  const usaStateCityList: USAStateCityList;
  export default usaStateCityList;
}
