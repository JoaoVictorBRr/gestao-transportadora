package com.empresa.backend.Data.Repository;

import com.empresa.backend.Data.Repository.Base.BaseRepository;
import com.empresa.backend.Domain.Interface.Repository.IUserRepository;
import com.empresa.backend.Domain.User;
import jakarta.persistence.EntityManager;
import jakarta.persistence.NoResultException;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class UserRepository  {

//    @PersistenceContext;
//    private EntityManager entityManager;
//
//    @Override
//    public List<User> findAllByEmail(String email) {
//        return entityManager.createQuery(
//            "SELECT u FROM User u WHERE u.email = :email", User.class)
//            .setParameter("email", email)
//            .getResultList();
//    }
//
//    @Override
//    public User findByEmail(String email) {
//        try {
//            return entityManager.createQuery(
//                "SELECT u FROM User u WHERE u.email = :email", User.class)
//                .setParameter("email", email)
//                .getSingleResult();
//        } catch (NoResultException e) {
//            return null;
//        }
//    }
}