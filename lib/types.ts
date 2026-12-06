export interface GridSettings {
    validFrom?: string;
    gridCapacity0_2: number;
    gridCapacity2_5: number;
    gridCapacity5_10: number;
    gridCapacity10_15: number;
    gridCapacity15_20: number;
    gridCapacity20_25: number;
    /** Optional tiers above 25 kW. 0 or missing: the 20-25 kW price is used. */
    gridCapacity25_50?: number;
    gridCapacity50_75?: number;
    gridCapacity75_100?: number;
    gridCapacity100_plus?: number;
    gridCapacityAverage: string;

    gridEnergyDay: number;
    gridEnergyNight: number;
    gridEnergyLowWeekends: boolean;
    /** Low price on Norwegian public holidays. */
    gridEnergyLowHoliday?: boolean;
    /** Hour (local time) when the day price starts. Default 6. */
    gridEnergyDayStart?: number;
    /** Hour (local time) when the day price ends. Default 22. */
    gridEnergyDayEnd?: number;
}

export type GridSettingsList = GridSettings[];

export interface GridSettingsConfig {
    id: string;
    description: string;
    settings: GridSettings | GridSettingsList;
}

export type GridSettingsConfigMap = { [key: string]: GridSettingsConfig };

export interface GridOptions {
    gridCompany: string;
}

export class GridPriceFetcherOptions {
    gridOptions?: GridOptions;
    fetchTime?: number; // Seconds in the hour to fetch data

    constructor({gridOptions, fetchTime}: {
        gridOptions?: GridOptions;
        fetchTime?: number
    }) {
        this.gridOptions = gridOptions;
        this.fetchTime = fetchTime;
    }

}