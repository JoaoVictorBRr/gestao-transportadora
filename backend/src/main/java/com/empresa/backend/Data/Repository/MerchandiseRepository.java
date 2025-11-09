package com.empresa.backend.Data.Repository;


import org.springframework.stereotype.Repository;


@Repository
public class MerchandiseRepository  {
//
//    default MerchandiseResponseListDto getAllObjectsbyFilter(EntityManager entityManager, MerchandiseRequestListDto request) {
//        MerchandiseResponseListDto response = new MerchandiseResponseListDto();
//        try {
//            entityManager.clear();
//            CriteriaBuilder cb = entityManager.getCriteriaBuilder();
//
//            // Consulta principal
//            CriteriaQuery<Merchandise> cq = cb.createQuery(Merchandise.class);
//            Root<Merchandise> root = cq.from(Merchandise.class);
//            cq.select(root);
//
//            // Ordenação segura
//            if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
//                cq.orderBy("desc".equalsIgnoreCase(request.getSortDirection())
//                        ? cb.desc(root.get(request.getSortBy()))
//                        : cb.asc(root.get(request.getSortBy())));
//            }
//
//            List<Merchandise> resultList = entityManager.createQuery(cq)
//                    .setFirstResult(request.getStart())
//                    .setMaxResults(request.getLength())
//                    .getResultList();
//
//            // Consulta de contagem
//            CriteriaQuery<Long> countQuery = cb.createQuery(Long.class);
//            Root<Merchandise> countRoot = countQuery.from(Merchandise.class);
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
//        return response;
//    }
}