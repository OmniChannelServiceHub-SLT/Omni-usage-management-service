const { listDataTransferAmounts } = require('../services/listDataTransferAmountsService');

// A81: GetDataTransferAmounts (listDataTransferAmounts)
// Work in progress: validates input and returns NOT_IMPLEMENTED until the output is available.
async function listDataTransferAmountsHandler(req, res, next) {
    const { subscriberID } = req.query;

    if (!subscriberID || !String(subscriberID).trim()) {
        return res.status(400).json({
            isSuccess: false,
            errorMessege: 'subscriberID query parameter is required',
            exceptionDetail: null,
            dataBundle: null,
            errorShow: null,
            errorCode: 'INVALID_REQUEST',
        });
    }

    try {
        const record = await listDataTransferAmounts(subscriberID);

        if (!record) {
            return res.status(501).json({
                isSuccess: false,
                errorMessege: 'This API is not implemented yet. Waiting for the expected output.',
                exceptionDetail: null,
                dataBundle: null,
                errorShow: null,
                errorCode: 'NOT_IMPLEMENTED',
            });
        }

        return res.status(200).json(record.mysltResponse);
    } catch (err) {
        next(err);
    }
}

module.exports = { listDataTransferAmountsHandler };