
export const DRIVERS = [
    {
        id: 1,
        name: 'Michael Chen',
        license: 'C987654321',
        experience: '5 Years',
        status: 'Active',
        documents: {
            abstract: { date: '2025-05-15', file: 'abstract_may.pdf' }, // Future date for validity
            license: { date: '2026-01-01', file: 'license_front.jpg' }
        }
    },
    {
        id: 2,
        name: 'David Wood',
        license: 'W123456789',
        experience: '12 Years',
        status: 'Inactive',
        documents: {
            abstract: { date: '2023-01-01', file: 'abstract_old.pdf' } // Expired
        }
    }
];

export const getDrivers = () => Promise.resolve(DRIVERS);
export const getDriverById = (id) => Promise.resolve(DRIVERS.find(d => d.id === parseInt(id)));

export const validateAbstractDate = (dateString) => {
    const abstractDate = new Date(dateString);
    const fifteenDaysAgo = new Date();
    fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);

    // Abstract date usually means "date issued", so it must be recent (within last 15 days)
    // OR it could mean expiry. User said: "validated to be no older than 15 days". 
    // This implies the ISSUE date must be recent.
    // So if abstractDate < fifteenDaysAgo, it is INVALID.

    // However, usually we store Expiry?
    // User request: "upload abstracts (validated to be no older than 15 days)"
    // This means when UPLOADING, check the issue date.

    const diffTime = Math.abs(new Date() - abstractDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 15;
};
