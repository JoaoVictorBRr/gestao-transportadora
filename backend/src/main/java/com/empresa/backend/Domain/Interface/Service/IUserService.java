package com.empresa.backend.Domain.Interface.Service;

import com.empresa.backend.Domain.Dtos.UserDto.List.UserRequestListDto;
import com.empresa.backend.Domain.Dtos.UserDto.List.UserResponseListDto;
import com.empresa.backend.Domain.User;
import java.util.List;

public interface IUserService extends IBaseService<User>{
        UserResponseListDto getAllObjectsbyFilter(UserRequestListDto request);
         List<User> findAllByEmail(String email);
        User findByEmail(String email);
}
