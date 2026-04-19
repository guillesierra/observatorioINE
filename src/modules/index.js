import {
  demographyCensusModule,
  demographyEventsModule,
  demographyPadronModule
} from './demography/index.js';
import { covidModule } from './covid/index.js';
import { nationalClassificationsModule } from './classifications/index.js';
import { educationCultureModule } from './education/index.js';
import { electoralProcessesModule } from './elections/index.js';
import {
  economyAccountsModule,
  economyBusinessModule,
  economyFinanceModule
} from './economy/index.js';
import {
  agricultureModule,
  environmentalAccountsModule,
  otherEnvironmentModule,
  wasteModule,
  waterModule
} from './environment/index.js';
import { experimentalModule } from './experimental/index.js';
import { europeanStatisticsModule } from './europe/index.js';
import { fmiModule } from './fmi/index.js';
import { hvdModule } from './hvd/index.js';
import { ipcModule } from './ipc/index.js';
import { ioeModule } from './ioe/index.js';
import {
  constructionHousingModule,
  industryEnergyModule
} from './industry/index.js';
import { healthModule } from './health/index.js';
import { scienceRdModule, scienceTicModule } from './science/index.js';
import {
  laborActivityModule,
  laborCostsModule,
  laborDisabilityModule,
  laborOtherModule
} from './labor/index.js';
import { livingConditionsModule } from './living/index.js';
import { odsModule } from './ods/index.js';
import {
  servicesCommerceModule,
  servicesGlobalModule,
  servicesTransportModule,
  servicesTourismModule
} from './services/index.js';
import { securityModule } from './security/index.js';
import { socialAnalysisModule } from './social-analysis/index.js';
import { synthesisExperimentalModule } from './synthesis-experimental/index.js';
import { synthesisModule } from './synthesis/index.js';
import { territorialModule } from './territorial/index.js';

const MODULES = new Map([
  [demographyPadronModule.id, demographyPadronModule],
  [demographyCensusModule.id, demographyCensusModule],
  [demographyEventsModule.id, demographyEventsModule],
  [covidModule.id, covidModule],
  [nationalClassificationsModule.id, nationalClassificationsModule],
  [educationCultureModule.id, educationCultureModule],
  [electoralProcessesModule.id, electoralProcessesModule],
  [economyAccountsModule.id, economyAccountsModule],
  [economyBusinessModule.id, economyBusinessModule],
  [economyFinanceModule.id, economyFinanceModule],
  [industryEnergyModule.id, industryEnergyModule],
  [constructionHousingModule.id, constructionHousingModule],
  [agricultureModule.id, agricultureModule],
  [waterModule.id, waterModule],
  [wasteModule.id, wasteModule],
  [environmentalAccountsModule.id, environmentalAccountsModule],
  [otherEnvironmentModule.id, otherEnvironmentModule],
  [experimentalModule.id, experimentalModule],
  [europeanStatisticsModule.id, europeanStatisticsModule],
  [fmiModule.id, fmiModule],
  [hvdModule.id, hvdModule],
  [ipcModule.id, ipcModule],
  [ioeModule.id, ioeModule],
  [healthModule.id, healthModule],
  [scienceRdModule.id, scienceRdModule],
  [scienceTicModule.id, scienceTicModule],
  [laborActivityModule.id, laborActivityModule],
  [laborCostsModule.id, laborCostsModule],
  [laborDisabilityModule.id, laborDisabilityModule],
  [laborOtherModule.id, laborOtherModule],
  [livingConditionsModule.id, livingConditionsModule],
  [odsModule.id, odsModule],
  [servicesGlobalModule.id, servicesGlobalModule],
  [servicesCommerceModule.id, servicesCommerceModule],
  [servicesTourismModule.id, servicesTourismModule],
  [servicesTransportModule.id, servicesTransportModule],
  [securityModule.id, securityModule],
  [socialAnalysisModule.id, socialAnalysisModule],
  [synthesisExperimentalModule.id, synthesisExperimentalModule],
  [synthesisModule.id, synthesisModule],
  [territorialModule.id, territorialModule]
]);

export function getModuleDefinition(moduleId) {
  return MODULES.get(moduleId) ?? null;
}
