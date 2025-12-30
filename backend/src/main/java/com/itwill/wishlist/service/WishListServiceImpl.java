package com.itwill.wishlist.service;

import com.itwill.wishlist.dto.WishListDto;
import com.itwill.wishlist.entity.WishList;
import com.itwill.wishlist.repository.WishListRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WishListServiceImpl implements WishListService {

    private final WishListRepository wishListRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public void addWish(WishListDto dto) {

        /* 중복 방지 */
        if (wishListRepository.existsByProductId(dto.getId())) {
            return;
        }

        WishList wish = WishList.builder()
                .productId(dto.getId())
                .name(dto.getName())
                .price(dto.getPrice())
                .discount(dto.getDiscount())
                .stock(dto.getStock())
                .image(dto.getImage())
                /* variation을 JSON 문자열로 저장 */
                .variation(writeJson(dto.getVariation()))
                .affiliateLink(dto.getAffiliateLink())
                .build();

        wishListRepository.save(wish);
    }

    @Override
    public List<WishListDto> getWishList() {
        return wishListRepository.findAll()
                .stream()
                .map(w -> WishListDto.builder()
                        .id(w.getProductId())
                        .name(w.getName())
                        .price(w.getPrice())
                        .discount(w.getDiscount())
                        .stock(w.getStock())
                        .image(w.getImage())
                        .variation(readJson(w.getVariation()))
                        .affiliateLink(w.getAffiliateLink())
                        .build()
                )
                .collect(Collectors.toList());
    }

    /* JSON 변환 유틸 */
    private String writeJson(Object obj) {
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (Exception e) {
            return "[]";
        }
    }

    private List<Object> readJson(String json) {
        try {
            return objectMapper.readValue(json, List.class);
        } catch (Exception e) {
            return List.of();
        }
    }
}
