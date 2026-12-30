const express = require('express');
const cors = require('cors');

const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

const getUsageSummaryRoutes = require('./APIs/getUsageSummary/routes/getUsageSummaryRoutes');
const getExtraGbRoutes = require('./APIs/getExtraGb/routes/getExtraGbRoutes');
const getBonusDataRoutes = require('./APIs/getBonusData/routes/getBonusDataRoutes');
const getFreeDataRoutes = require('./APIs/getFreeData/routes/getFreeDataRoutes');
const getCurrMonthDailyRoutes = require('./APIs/getCurrMonthDaily/routes/getCurrMonthDailyRoutes');
const getPrevMonthDailyRoutes = require('./APIs/getPrevMonthDaily/routes/getPrevMonthDailyRoutes');
const listOfferingExtraGbRoutes = require('./APIs/listOfferingExtraGb/routes/listOfferingExtraGbRoutes');
const getWeeksUsageRoutes = require('./APIs/getWeeksUsage/routes/getWeeksUsageRoutes');
const retrieveProtocolRoutes = require('./APIs/retrieveProtocol/routes/retrieveProtocolRoutes');
const getCurrentDailyUsageRoutes = require('./APIs/getCurrentDailyUsage/routes/getCurrentDailyUsageRoutes');
const getPrevDailyUsageRoutes = require('./APIs/getPrevDailyUsage/routes/getPrevDailyUsageRoutes');

const { usageRouter, usageSpecificationRouter } = require('./APIs/tmf635/tmf635Routes');

const listOfferingExtraGbMobileRoutes = require('./APIs/listOfferingExtraGbMobile/routes/listOfferingExtraGbMobileRoutes');

const listDataTransferAmountsRoutes = require('./APIs/listDataTransferAmounts/routes/listDataTransferAmountsRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.use('/tmf-api/usageManagement/v4/getUsageSummary', getUsageSummaryRoutes);
app.use('/tmf-api/usageManagement/v4/getExtraGb', getExtraGbRoutes);
app.use('/tmf-api/usageManagement/v4/getBonusData', getBonusDataRoutes);
app.use('/tmf-api/usageManagement/v4/getFreeData', getFreeDataRoutes);
app.use('/tmf-api/usageManagement/v4/getCurrMonthDaily', getCurrMonthDailyRoutes);
app.use('/tmf-api/usageManagement/v4/getPrevMonthDaily', getPrevMonthDailyRoutes);
app.use('/tmf-api/usageManagement/v4/listOfferingExtraGb', listOfferingExtraGbRoutes);
app.use('/tmf-api/usageManagement/v4/getWeeksUsage', getWeeksUsageRoutes);
app.use('/tmf-api/usageManagement/v4/retrieveProtocol', retrieveProtocolRoutes);
app.use('/tmf-api/usageManagement/v4/getCurrentDailyUsage', getCurrentDailyUsageRoutes);
app.use('/tmf-api/usageManagement/v4/getPrevDailyUsage', getPrevDailyUsageRoutes);

app.use('/tmf-api/usageManagement/v4/usage', usageRouter);
app.use('/tmf-api/usageManagement/v4/usageSpecification', usageSpecificationRouter);

app.use('/tmf-api/usageManagement/v4/listOfferingExtraGbMobile', listOfferingExtraGbMobileRoutes);

app.use('/tmf-api/usageManagement/v4/listDataTransferAmounts', listDataTransferAmountsRoutes);

app.use(errorHandler);

module.exports = app;