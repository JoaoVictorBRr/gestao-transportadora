package com.empresa.backend.Data.Repository;

import org.springframework.stereotype.Repository;

@Repository
public class EmployeeRepository  {
    
//    @PersistenceContext;
//    private EntityManager entityManager;
//    
//    public EmployeeResponseListDto getAllObjectsbyFilter(EmployeeRequestListDto request) {
//        EmployeeResponseListDto response = new EmployeeResponseListDto();
//        try {
//            entityManager.clear();
//            CriteriaBuilder cb = entityManager.getCriteriaBuilder();
//            CriteriaQuery<Employee> cq = cb.createQuery(Employee.class);
//            Root<Employee> root = cq.from(Employee.class);
//            cq.select(root);
//
//            // Ordenação segura
//            if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
//                cq.orderBy("desc".equalsIgnoreCase(request.getSortDirection())
//                        ? cb.desc(root.get(request.getSortBy()))
//                        : cb.asc(root.get(request.getSortBy())));
//            }
//
//            List<Employee> resultList = entityManager.createQuery(cq)
//                    .setFirstResult(request.getStart())
//                    .setMaxResults(request.getLength())
//                    .getResultList();
//
//            // Contagem total
//            CriteriaQuery<Long> countQuery = cb.createQuery(Long.class);
//            Root<Employee> countRoot = countQuery.from(Employee.class);
//            countQuery.select(cb.count(countRoot));
//            Long totalRecords = entityManager.createQuery(countQuery).getSingleResult();
//
//            response.setData(resultList);
//            response.setRecordsTotal(totalRecords.intValue());
//            response.setRecordsFiltered(totalRecords.intValue());
//            response.setDraw(request.getDraw());
//        } catch (Exception e) {
//            e.printStackTrace();
//            response.setData(List.of());
//            response.setRecordsTotal(0);
//            response.setRecordsFiltered(0);
//            response.setDraw(request.getDraw());
//        }
//
//        return response;
//    }
}
