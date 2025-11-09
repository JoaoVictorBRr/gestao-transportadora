package com.empresa.backend.Domain.Interface.Repository;

import com.empresa.backend.Data.Repository.Base.BaseRepository;
import com.empresa.backend.Domain.User;
import java.util.List;

public interface IUserRepository extends BaseRepository<User, Long>{
  List<User> findAllByEmail(String email);
  User findByEmail(String email);
}
