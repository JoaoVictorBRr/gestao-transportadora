import api from "./axiosConfig";

const dashboardService = {
  async getMetrics(filters = {}) {
    try {
      const [employees, trucks, trips, payments, merchandises] =
        await Promise.all([
          api.get("http://localhost:8080/api/employees", {
            params: { 
              draw: 1, 
              start: 0, 
              length: 1,
              dateCreatedStart: filters.dateCreatedStart,
              dateCreatedEnd: filters.dateCreatedEnd
            },
          }),
          api.get("http://localhost:8080/api/trucks", {
            params: { 
              draw: 1, 
              start: 0, 
              length: 1,
              dateCreatedStart: filters.dateCreatedStart,
              dateCreatedEnd: filters.dateCreatedEnd
            },
          }),
          api.get("http://localhost:8080/api/trips", {
            params: {
              draw: 1,
              start: 0,
              length: 1000,
              sortBy: "dateGo",
              sortDirection: "desc",
              dateCreatedStart: filters.dateCreatedStart,
              dateCreatedEnd: filters.dateCreatedEnd
            },
          }),
          api.get("http://localhost:8080/api/payments", {
            params: {
              draw: 1,
              start: 0,
              length: 1000,
              sortBy: "paymentDate",
              sortDirection: "desc",
              dateCreatedStart: filters.dateCreatedStart,
              dateCreatedEnd: filters.dateCreatedEnd
            },
          }),
          api.get("http://localhost:8080/api/merchandises", {
            params: { 
              draw: 1, 
              start: 0, 
              length: 1,
              dateCreatedStart: filters.dateCreatedStart,
              dateCreatedEnd: filters.dateCreatedEnd
            },
          }),
        ]);

      return {
        totalEmployees: employees.data.recordsTotal || 0,
        totalTrucks: trucks.data.recordsTotal || 0,
        totalTrips: trips.data.recordsTotal || 0,
        totalPayments: payments.data.recordsTotal || 0,
        totalMerchandises: merchandises.data.recordsTotal || 0,
        recentTrips: trips.data.data?.slice(0, 5) || [],
        recentPayments: payments.data.data?.slice(0, 5) || [],
        tripsData: trips.data.data || [],
        paymentsData: payments.data.data || [],
      };
    } catch (error) {
      console.error("Erro ao buscar métricas:", error);
      throw error;
    }
  },
};

export default dashboardService;
