import { Statistics } from "../schema/statistics.model";


export const statisticsProviders = [
  {
    provide: 'Statistics_REPOSITORY',
    useValue: Statistics,
  },
];