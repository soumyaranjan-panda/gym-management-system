package com.gym.repository;

import com.gym.entity.Transfer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransferRepository extends JpaRepository<Transfer, Long> {
    List<Transfer> findByFromMemberIdOrToMemberId(Long fromMemberId, Long toMemberId);
    List<Transfer> findAllByOrderByCreatedAtDesc();
}