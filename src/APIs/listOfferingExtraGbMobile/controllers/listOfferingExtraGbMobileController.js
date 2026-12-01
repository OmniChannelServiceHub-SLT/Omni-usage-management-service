const { listOfferingExtraGbMobile } = require('../services/listOfferingExtraGbMobileService');

async function listOfferingExtraGbMobileHandler(req, res, next) {
    const { subscriberID, basepackage } = req.query;

    const errors = [];
    if (!subscriberID) {
        errors.push('subscriberID query parameter is required');
    }
    if (!basepackage || !String(basepackage).trim()) {
        errors.push('basepackage query parameter is required (for example WEB FAMILY PLUS)');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            isSuccess: false,
            errorMessege: errors.join('; '),
            exceptionDetail: null,
            dataBundle: null,
            errorShow: null,
            errorCode: 'INVALID_REQUEST',
        });
    }

    try {
        const record = await listOfferingExtraGbMobile(subscriberID, basepackage);

        if (!record || !record.mysltResponse) {
            return res.status(200).json({
                isSuccess: false,
                errorMessege: 'No mobile extra GB packages found for this subscriber and base package',
                exceptionDetail: null,
                dataBundle: null,
                errorShow: null,
                errorCode: 'NOT_FOUND',
            });
        }

        // Stored MySLT response is returned exactly as saved
        return res.status(200).json(record.mysltResponse);
    } catch (err) {
        next(err);
    }
}

module.exports = { listOfferingExtraGbMobileHandler };