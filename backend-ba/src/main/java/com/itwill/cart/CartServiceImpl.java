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
import com.itwill.product.repository.ProductRepository;
import com.itwill.user.entity.User;
import com.itwill.user.repository.UserRepository;

import jakarta.transaction.Transactional;

@Builder
@Service
public class CartServiceImpl implements CartService{
    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;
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
    @Transactional
    public Long cartWrite(CartDto cartDto) throws Exception {
        System.out.println("########################cartDto.getPNo()    :::: " + cartDto.getPNo());
      Cart cartEntity = Cart.toEntity(cartDto);
        User userEntity = userRepository.findById(cartDto.getUserId()).get();
        Product productEntity = productRepository.findById(cartDto.getPNo()).get();
        cartEntity.setUser(userEntity);
        cartEntity.setProduct(productEntity);
      cartEntity = cartRepository.save(cartEntity);
            
    
        List<Cart> cartEntity2 = cartRepository.findByUser(userEntity);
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
