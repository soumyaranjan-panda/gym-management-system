package com.gym.service;

import com.gym.entity.Member;
import com.gym.entity.MembershipPlan;
import com.gym.entity.Transfer;
import com.gym.repository.TransferRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class TransferService {
    
    @Autowired
    private TransferRepository transferRepository;
    
    @Autowired
    private MemberService memberService;
    
    @Autowired
    private MembershipPlanService planService;
    
    @Transactional
    public Transfer transferMembership(Long fromMemberId, Long toMemberId, String notes) {
        Member fromMember = memberService.getMemberById(fromMemberId);
        Member toMember = memberService.getMemberById(toMemberId);
        
        LocalDate today = LocalDate.now();
        LocalDate endDate = fromMember.getEndDate();
        
        if (endDate.isBefore(today)) {
            throw new RuntimeException("Cannot transfer expired membership");
        }
        
        long remainingDays = ChronoUnit.DAYS.between(today, endDate);
        
        if (remainingDays < 1) {
            throw new RuntimeException("Membership has no remaining days to transfer");
        }
        
        MembershipPlan plan = null;
        if (fromMember.getPlanId() != null) {
            try {
                plan = planService.getPlanById(fromMember.getPlanId());
            } catch (Exception e) {
                // Plan not found
            }
        }
        
        BigDecimal transferFee;
        boolean isFreeTransfer = false;
        
        if (plan != null && Boolean.TRUE.equals(plan.getIsFreeTransfer())) {
            transferFee = BigDecimal.ZERO;
            isFreeTransfer = true;
        } else {
            transferFee = plan != null && plan.getTransferFee() != null 
                ? plan.getTransferFee() 
                : new BigDecimal("500");
        }
        
        LocalDate newEndDate = today.plusDays(remainingDays);
        
        toMember.setMembershipPlan(fromMember.getMembershipPlan());
        toMember.setPlanId(fromMember.getPlanId());
        toMember.setStartDate(today);
        toMember.setEndDate(newEndDate);
        toMember.setAmountPaid(fromMember.getAmountPaid());
        toMember.setPaymentStatus("PAID");
        
        memberService.updateMemberWithoutDTO(toMember.getId(), toMember);
        
        Transfer transfer = new Transfer(
            fromMemberId,
            toMemberId,
            fromMember.getPlanId(),
            endDate,
            (int) remainingDays,
            transferFee,
            isFreeTransfer,
            today,
            newEndDate
        );
        transfer.setNotes(notes);
        
        return transferRepository.save(transfer);
    }
    
    public List<Transfer> getAllTransfers() {
        return transferRepository.findAllByOrderByCreatedAtDesc();
    }
    
    public List<Transfer> getTransfersByMember(Long memberId) {
        return transferRepository.findByFromMemberIdOrToMemberId(memberId, memberId);
    }
    
    public Transfer getTransferById(Long id) {
        return transferRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transfer not found with id: " + id));
    }
}