package com.empresa.backend.Data.Repository;

import jakarta.persistence.*;

public class JPAUtil {
       private static final EntityManagerFactory emf =
        Persistence.createEntityManagerFactory("meuPU");

    public static EntityManager getEntityManager() {
        return emf.createEntityManager();
    }
}
