package com.empresa.backend.Data.Repository;


import org.springframework.stereotype.Repository;


@Repository
public class TruckRepository  {

//    default TruckResponseListDto getAllObjectsbyFilter(EntityManager entityManager, TruckRequestListDto request) {
//        TruckResponseListDto response = new TruckResponseListDto();
//        try {
//            entityManager.clear();
//            CriteriaBuilder cb = entityManager.getCriteriaBuilder();
//
//            // Consulta principal
//            CriteriaQuery<Truck> cq = cb.createQuery(Truck.class);
//            Root<Truck> root = cq.from(Truck.class);
//            cq.select(root);
//
//            // Ordenação segura
//            if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
//                cq.orderBy("desc".equalsIgnoreCase(request.getSortDirection())
//                        ? cb.desc(root.get(request.getSortBy()))
//                        : cb.asc(root.get(request.getSortBy())));
//            }
//
//            List<Truck> resultList = entityManager.createQuery(cq)
//                    .setFirstResult(request.getStart())
//                    .setMaxResults(request.getLength())
//                    .getResultList();
//
//            // Consulta de contagem
//            CriteriaQuery<Long> countQuery = cb.createQuery(Long.class);
//            Root<Truck> countRoot = countQuery.from(Truck.class);
//            countQuery.select(cb.count(countRoot));
//            Long totalRecords = entityManager.createQuery(countQuery).getSingleResult();
//
//            response.setData(resultList);
//            response.setRecordsTotal(totalRecords.intValue());
//            response.setRecordsFiltered(totalRecords.intValue());
//            response.setDraw(request.getDraw());
//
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