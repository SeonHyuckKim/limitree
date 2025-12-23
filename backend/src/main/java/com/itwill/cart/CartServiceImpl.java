package com.itwill.cart;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import lombok.Builder;

import com.itwill.cart.dto.CartDto;
import com.itwill.cart.entity.Cart;
import com.itwill.cart.repository.CartRepository;
import com.itwill.product.entity.Product;
import com.itwill.user.entity.User;

@Builder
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
            User user =         User.builder()
                .userId(cartDto.getUserId())
                .build();
            Product product =         Product.builder()
                .pNo(cartDto.getPNo())
                .build();      
        List<Cart> cartEntity2 = cartRepository.findByUser(user );
        System.out.println("cartEntity2>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>" + cartEntity2 + " :::: " + cartEntity2.size());
        for (Cart cart2 : cartEntity2) {
            System.out.println(">>>>>>>>>>>>>>>>>>> " + cart2.getUser().getUserId());
        }
		return cartEntity.getCNo();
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
