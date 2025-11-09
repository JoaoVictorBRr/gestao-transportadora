package com.empresa.backend.Data.Repository;

import org.springframework.stereotype.Repository;


@Repository
public class TripRepository  {

//
//    default TripResponseListDto getAllObjectsbyFilter(EntityManager entityManager, TripRequestListDto request) {
//        TripResponseListDto response = new TripResponseListDto();
//        try {
//            entityManager.clear();
//            CriteriaBuilder cb = entityManager.getCriteriaBuilder();
//
//            // Consulta principal
//            CriteriaQuery<Trip> cq = cb.createQuery(Trip.class);
//            Root<Trip> root = cq.from(Trip.class);
//            cq.select(root);
//
//            // Ordenação segura
//            if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
//                cq.orderBy("desc".equalsIgnoreCase(request.getSortDirection())
//                        ? cb.desc(root.get(request.getSortBy()))
//                        : cb.asc(root.get(request.getSortBy())));
//            }
//
//            List<Trip> resultList = entityManager.createQuery(cq)
//                    .setFirstResult(request.getStart())
//                    .setMaxResults(request.getLength())
//                    .getResultList();
//
//            // Consulta de contagem
//            CriteriaQuery<Long> countQuery = cb.createQuery(Long.class);
//            Root<Trip> countRoot = countQuery.from(Trip.class);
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