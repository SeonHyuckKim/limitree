package com.itwill.compare.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.itwill.compare.entity.Compare;

@Repository
public interface CompareRepository extends JpaRepository<Compare,String> {

}
