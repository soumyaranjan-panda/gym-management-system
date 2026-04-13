package com.gym.service;

import com.gym.dto.MemberDTO;
import com.gym.entity.Member;
import com.gym.entity.MembershipPlan;
import com.gym.repository.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class MemberService {
    
    @Autowired
    private MemberRepository memberRepository;
    
    @Autowired
    private MembershipPlanService planService;
    
    public Member addMember(MemberDTO memberDTO) {
        Member member = new Member();
        member.setFullName(memberDTO.getFullName());
        member.setPhoneNumber(memberDTO.getPhoneNumber());
        member.setEmail(memberDTO.getEmail());
        member.setAge(memberDTO.getAge());
        member.setGender(memberDTO.getGender());
        member.setAddress(memberDTO.getAddress());
        member.setMembershipPlan(memberDTO.getMembershipPlan());
        member.setPlanId(memberDTO.getPlanId());
        member.setStartDate(memberDTO.getStartDate());
        member.setPaymentStatus(memberDTO.getPaymentStatus() != null ? memberDTO.getPaymentStatus() : "PENDING");
        member.setPaymentMethod(memberDTO.getPaymentMethod());
        
        // Calculate end date and set amount paid
        LocalDate endDate = calculateEndDate(memberDTO.getStartDate(), memberDTO.getPlanId(), memberDTO.getMembershipPlan());
        member.setEndDate(endDate);
        
        // Use plan price as amount if not provided
        if (memberDTO.getAmountPaid() != null) {
            member.setAmountPaid(memberDTO.getAmountPaid());
        } else if (memberDTO.getPlanId() != null) {
            try {
                MembershipPlan plan = planService.getPlanById(memberDTO.getPlanId());
                member.setAmountPaid(plan.getPrice());
            } catch (Exception e) {
                // Plan not found, continue without setting amount
            }
        }
        
        return memberRepository.save(member);
    }
    
    public List<Member> getAllMembers() {
        return memberRepository.findAll();
    }
    
    public Member getMemberById(Long id) {
        return memberRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Member not found with id: " + id));
    }
    
    public Member updateMember(Long id, MemberDTO memberDTO) {
        Member member = getMemberById(id);
        
        member.setFullName(memberDTO.getFullName());
        member.setPhoneNumber(memberDTO.getPhoneNumber());
        member.setEmail(memberDTO.getEmail());
        member.setAge(memberDTO.getAge());
        member.setGender(memberDTO.getGender());
        member.setAddress(memberDTO.getAddress());
        member.setMembershipPlan(memberDTO.getMembershipPlan());
        member.setPlanId(memberDTO.getPlanId());
        member.setStartDate(memberDTO.getStartDate());
        member.setPaymentStatus(memberDTO.getPaymentStatus());
        member.setPaymentMethod(memberDTO.getPaymentMethod());
        
        LocalDate endDate = calculateEndDate(memberDTO.getStartDate(), memberDTO.getPlanId(), memberDTO.getMembershipPlan());
        member.setEndDate(endDate);
        
        if (memberDTO.getAmountPaid() != null) {
            member.setAmountPaid(memberDTO.getAmountPaid());
        } else if (memberDTO.getPlanId() != null) {
            try {
                MembershipPlan plan = planService.getPlanById(memberDTO.getPlanId());
                member.setAmountPaid(plan.getPrice());
            } catch (Exception e) {
                // Plan not found, keep existing amount
            }
        }
        
        return memberRepository.save(member);
    }
    
    public void deleteMember(Long id) {
        Member member = getMemberById(id);
        memberRepository.delete(member);
    }
    
    public Member updateMemberWithoutDTO(Long id, Member updatedMember) {
        Member member = getMemberById(id);
        member.setFullName(updatedMember.getFullName());
        member.setPhoneNumber(updatedMember.getPhoneNumber());
        member.setEmail(updatedMember.getEmail());
        member.setAge(updatedMember.getAge());
        member.setGender(updatedMember.getGender());
        member.setAddress(updatedMember.getAddress());
        member.setMembershipPlan(updatedMember.getMembershipPlan());
        member.setPlanId(updatedMember.getPlanId());
        member.setStartDate(updatedMember.getStartDate());
        member.setEndDate(updatedMember.getEndDate());
        member.setAmountPaid(updatedMember.getAmountPaid());
        member.setPaymentStatus(updatedMember.getPaymentStatus());
        member.setPaymentMethod(updatedMember.getPaymentMethod());
        return memberRepository.save(member);
    }
    
    public List<Member> searchMembers(String query) {
        if (query == null || query.trim().isEmpty()) {
            return memberRepository.findAll();
        }
        return memberRepository.searchMembers(query);
    }
    
    public LocalDate calculateEndDate(LocalDate startDate, Long planId, String membershipPlan) {
        // If plan ID is provided, get duration from plan
        if (planId != null) {
            try {
                MembershipPlan plan = planService.getPlanById(planId);
                return startDate.plusMonths(plan.getDurationMonths());
            } catch (Exception e) {
                // Fall back to plan name
            }
        }
        
        // Fall back to old logic based on plan name
        return switch (membershipPlan) {
            case "1 Month" -> startDate.plusMonths(1);
            case "3 Months" -> startDate.plusMonths(3);
            case "6 Months" -> startDate.plusMonths(6);
            case "1 Year" -> startDate.plusYears(1);
            default -> startDate.plusMonths(1);
        };
    }
    
    public long getTotalMembers() {
        return memberRepository.count();
    }
    
    public long getActiveMembers() {
        List<Member> allMembers = memberRepository.findAll();
        return allMembers.stream()
                .filter(m -> "ACTIVE".equals(m.getMembershipStatus()))
                .count();
    }
    
    public long getExpiredMembers() {
        List<Member> allMembers = memberRepository.findAll();
        return allMembers.stream()
                .filter(m -> "EXPIRED".equals(m.getMembershipStatus()))
                .count();
    }
    
    public long getExpiringSoonMembers() {
        List<Member> allMembers = memberRepository.findAll();
        return allMembers.stream()
                .filter(m -> "EXPIRING_SOON".equals(m.getMembershipStatus()))
                .count();
    }
    
    public double getTotalRevenue() {
        List<Member> allMembers = memberRepository.findAll();
        return allMembers.stream()
                .filter(m -> m.getAmountPaid() != null)
                .mapToDouble(m -> m.getAmountPaid().doubleValue())
                .sum();
    }
    
    public List<Member> getMembersByPlan(Long planId) {
        return memberRepository.findAll().stream()
                .filter(m -> planId.equals(m.getPlanId()))
                .collect(java.util.stream.Collectors.toList());
    }
}