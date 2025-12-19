package com.itwill.user;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itwill.user.dto.CartDto;
import com.itwill.user.repository.CartRepository;
import com.itwill.user.entity.Cart;
import com.itwill.user.entity.User;

@Service
public class CartServiceImpl implements CartService{
    @Autowired
    private CartRepository cartRepository;
    @Autowired
    private ModelMapper modelMapper;

	public void modelMapperUse(){
		CartDto cartDto=new CartDto();
		Cart cartEntity=new Cart();

		modelMapper.map(cartDto,cartEntity);
		Cart mappedUserEntity=  modelMapper.map(cartDto,Cart.class);
		modelMapper.map(cartEntity,cartDto);
		CartDto mappUserDto= modelMapper.map(cartEntity,CartDto.class);

	}

    @Override
    public Long cartWrite(CartDto cartDto) throws Exception {
		Cart cart = Cart.toEntity(cartDto);
		Cart cartEntity = cartRepository.save(cart);
		return cartEntity.getCartNo();
    }
    /*

    @Override
    public List<CartDto> findCartByUserId(User user) throws Exception {
        List<Cart> cartEntities = cartRepository.findByUserId(user);
            
            // 2. 여러 개의 데이터를 처리하기 위해 List 형태로 변환하여 반환
            return cartEntities.stream()
                    .map(CartDto::toDto)
                    .collect(Collectors.toList());
}
                     */
}
