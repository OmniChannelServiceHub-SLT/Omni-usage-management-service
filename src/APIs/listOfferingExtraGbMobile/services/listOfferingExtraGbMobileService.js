const { Usage } = require('../../../models/TMF635_UsageManagement');

// Base package names are matched ignoring case and surrounding spaces
function normalize(name) {
    return String(name).trim().toUpperCase();
}

async function listOfferingExtraGbMobile(subscriberID, basepackage) {
    const record = await Usage.findOne({
        usageType: 'OfferingExtraGbMobile',
        'relatedParty.id': subscriberID,
        'relatedParty.@referredType': 'Subscriber',
        usageCharacteristic: {
            $elemMatch: { name: 'basepackage', value: normalize(basepackage) },
        },
    }).sort({ createdAt: -1 });

    return record;
}

module.exports = { listOfferingExtraGbMobile };