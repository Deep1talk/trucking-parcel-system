
export const CLIENTS = [
    { id: 1, name: 'ABC Trucking Ltd', contact: 'John Smith', email: 'john@abc.com', status: 'Active', vehicles: 12 },
    { id: 2, name: 'Global Logistics Inc', contact: 'Sarah Connor', email: 'sarah@global.com', status: 'Active', vehicles: 45 },
    { id: 3, name: 'Rapid Transport', contact: 'Mike Ross', email: 'mike@rapid.com', status: 'Inactive', vehicles: 5 },
];

export const getClients = () => {
    return Promise.resolve(CLIENTS);
};

export const createClient = (clientData) => {
    const newClient = {
        id: CLIENTS.length + 1,
        ...clientData,
        status: 'Active',
        vehicles: 0
    };
    CLIENTS.push(newClient);
    return Promise.resolve(newClient);
};
