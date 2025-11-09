package com.empresa.backend.Data.Repository;

import org.springframework.stereotype.Repository;


@Repository
public class PaymentRepository  {
//
//
//    default PaymentResponseListDto getAllObjectsbyFilter(EntityManager entityManager, PaymentRequestListDto request) {
//        PaymentResponseListDto response = new PaymentResponseListDto();
//        try {
//            entityManager.clear();
//            CriteriaBuilder cb = entityManager.getCriteriaBuilder();
//
//            // Consulta principal
//            CriteriaQuery<Payment> cq = cb.createQuery(Payment.class);
//            Root<Payment> root = cq.from(Payment.class);
//            cq.select(root);
//
//            // Ordenação segura
//            if (request.getSortBy() != null && !request.getSortBy().isEmpty()) {
//                cq.orderBy("desc".equalsIgnoreCase(request.getSortDirection())
//                        ? cb.desc(root.get(request.getSortBy()))
//                        : cb.asc(root.get(request.getSortBy())));
//            }
//
//            List<Payment> resultList = entityManager.createQuery(cq)
//                    .setFirstResult(request.getStart())
//                    .setMaxResults(request.getLength())
//                    .getResultList();
//
//            // Contagem total
//            CriteriaQuery<Long> countQuery = cb.createQuery(Long.class);
//            Root<Payment> countRoot = countQuery.from(Payment.class);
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