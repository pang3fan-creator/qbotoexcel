import { isSqliteDialect } from '../shared/dialect';
import * as pgSchema from './pg/pricing-plan';
import * as sqliteSchema from './sqlite/pricing-plan';

export { planDurationTypes } from '../constants';

const _impl = (isSqliteDialect() ? sqliteSchema : pgSchema) as typeof pgSchema;
export const pricingPlan = _impl.pricingPlan;
