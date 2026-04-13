package com.gym.service;

import com.gym.entity.MembershipPlan;
import com.gym.repository.MembershipPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MembershipPlanService {
    
    @Autowired
    private MembershipPlanRepository planRepository;
    
    public MembershipPlan createPlan(MembershipPlan plan) {
        return planRepository.save(plan);
    }
    
    public List<MembershipPlan> getAllPlans() {
        return planRepository.findAll();
    }
    
    public List<MembershipPlan> getActivePlans() {
        return planRepository.findByIsActiveTrue();
    }
    
    public MembershipPlan getPlanById(Long id) {
        return planRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plan not found with id: " + id));
    }
    
    public MembershipPlan updatePlan(Long id, MembershipPlan plan) {
        MembershipPlan existing = getPlanById(id);
        existing.setName(plan.getName());
        existing.setDurationMonths(plan.getDurationMonths());
        existing.setPrice(plan.getPrice());
        existing.setDescription(plan.getDescription());
        existing.setFeatures(plan.getFeatures());
        existing.setIsActive(plan.getIsActive());
        return planRepository.save(existing);
    }
    
    public void deletePlan(Long id) {
        MembershipPlan plan = getPlanById(id);
        plan.setIsActive(false);
        planRepository.save(plan);
    }
}