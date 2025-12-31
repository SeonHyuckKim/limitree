package com.itwill.compare.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itwill.compare.repository.CompareRepository;
import com.itwill.product.repository.ProductRepository;
import com.itwill.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional // ****추후에 필요한 메서들에 별도로 뿌리자! *******
public class CompareService {

    private final CompareRepository compareRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

}
