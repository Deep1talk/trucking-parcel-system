
export const VEHICLES = [
    {
        id: 1,
        unit: '1001',
        vin: '1M8GDM9A_KP042788',
        make: 'Freightliner',
        year: 2022,
        client: 'ABC Trucking Ltd',
        status: 'Active',
        pmDue: '2023-11-15',
        lastService: '2023-08-15'
    },
    {
        id: 2,
        unit: '1002',
        vin: '2NKHKL8X_LM123456',
        make: 'Volvo',
        year: 2021,
        client: 'ABC Trucking Ltd',
        status: 'Out of Service',
        pmDue: '2023-10-01',
        lastService: '2023-06-01'
    },
];

export const MAINTENANCE_LOGS = {
    1: [
        { id: 101, type: 'PM', date: '2023-08-15', description: 'Regular Service', cost: 450, document: 'pm_report_aug.pdf' },
        { id: 102, type: 'Repair', date: '2023-07-20', description: 'Brake Adjustment', cost: 120, document: 'inv_123.pdf' }
    ]
};

export const getVehicles = () => Promise.resolve(VEHICLES);
export const getVehicleById = (id) => Promise.resolve(VEHICLES.find(v => v.id === parseInt(id)));
export const getMaintenanceLogs = (vehicleId) => Promise.resolve(MAINTENANCE_LOGS[vehicleId] || []);

export const addMaintenanceLog = (vehicleId, log) => {
    if (!MAINTENANCE_LOGS[vehicleId]) MAINTENANCE_LOGS[vehicleId] = [];
    MAINTENANCE_LOGS[vehicleId].push({ ...log, id: Date.now() });
    return Promise.resolve(true);
};
