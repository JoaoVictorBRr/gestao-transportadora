package com.empresa.backend.Domain.Interface.Service;

import java.util.List;


public interface IBaseService<TEntity> {
   
    public TEntity addObject(TEntity entity) ;
    public List<TEntity> getAllObjects() ;
    public TEntity getObjectById(long id) ;
    public void deleteObjectById(long id) ;
    public TEntity updateObject(TEntity entity);
}
