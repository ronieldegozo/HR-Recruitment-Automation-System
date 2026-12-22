package org.hr.recruitmen.automation.organization.service;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.HashMap;

import org.hr.recruitmen.automation.dto.UserResponseDTO;
import org.hr.recruitmen.automation.organization.dto.AssignmentRequest;
import org.hr.recruitmen.automation.organization.dto.AssignmentResponseDTO;
import org.hr.recruitmen.automation.organization.dto.RecruiterProgressResponseDTO;
import org.hr.recruitmen.automation.organization.dto.StoreResponseDTO;
import org.hr.recruitmen.automation.organization.model.RecruiterAssignmentEntity;
import org.hr.recruitmen.automation.organization.model.TeamLeadStoreAssignmentEntity;
import org.hr.recruitmen.automation.organization.repository.AssignmentRepository;
import org.hr.recruitmen.automation.organization.repository.ProgressRepository;
import org.hr.recruitmen.automation.organization.repository.StoreRepository;
import org.hr.recruitmen.automation.security.AppRole;
import org.hr.recruitmen.automation.security.AuthApiException;
import org.hr.recruitmen.automation.service.SupabaseAuthService;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.persistence.PersistenceException;
import jakarta.transaction.Transactional;

@ApplicationScoped
public class TeamLeadMonitoringService {
    @Inject AssignmentRepository assignmentRepository;
    @Inject StoreRepository storeRepository;
    @Inject ProgressRepository progressRepository;
    @Inject SupabaseAuthService authService;

    public List<StoreResponseDTO> listStores(UUID teamLeadId) {
        return storeRepository.listActiveForTeamLead(teamLeadId).stream().map(StoreResponseDTO::from).toList();
    }

    public List<AssignmentResponseDTO> listRecruiters(UUID teamLeadId) {
        Map<UUID, UserResponseDTO> users = new HashMap<>();
        authService.listUsersByRole(AppRole.RECRUITER).forEach(user -> users.put(user.userId(), user));
        return assignmentRepository.listActiveRecruitersForTeamLead(teamLeadId).stream()
                .map(assignment -> toAssignment(assignment, users)).toList();
    }

    public List<UserResponseDTO> availableRecruiters(UUID teamLeadId, UUID storeId) {
        requireStoreAssignment(teamLeadId, storeId, false);
        var assigned = assignmentRepository.listActiveRecruiterIds();
        return authService.listUsersByRole(AppRole.RECRUITER).stream()
                .filter(user -> !assigned.contains(user.userId())).toList();
    }

    public List<AssignmentResponseDTO> listStoreRecruiters(UUID teamLeadId, UUID storeId) {
        TeamLeadStoreAssignmentEntity lead = requireStoreAssignment(teamLeadId, storeId, false);
        Map<UUID, UserResponseDTO> users = new HashMap<>();
        authService.listUsersByRole(AppRole.RECRUITER).forEach(user -> users.put(user.userId(), user));
        return assignmentRepository.listActiveRecruiters(lead.getId()).stream()
                .map(assignment -> toAssignment(assignment, users)).toList();
    }

    @Transactional
    public AssignmentResponseDTO assignRecruiter(UUID teamLeadId, UUID storeId, AssignmentRequest request) {
        TeamLeadStoreAssignmentEntity lead = requireStoreAssignment(teamLeadId, storeId, true);
        UserResponseDTO recruiter = authService.requireUserRole(request.userId(), AppRole.RECRUITER);
        if (assignmentRepository.findActiveRecruiter(recruiter.userId()).isPresent()) {
            throw new AuthApiException(409, "This Recruiter already has an active Team Lead assignment.");
        }
        RecruiterAssignmentEntity assignment = new RecruiterAssignmentEntity(lead.getId(), recruiter.userId(), teamLeadId);
        try {
            assignmentRepository.persist(assignment);
            assignmentRepository.flush();
            return new AssignmentResponseDTO(recruiter.userId(), recruiter.email(), AppRole.RECRUITER, assignment.getAssignedAt());
        } catch (PersistenceException e) {
            throw new AuthApiException(409, "The Recruiter assignment conflicts with an existing assignment.");
        }
    }

    private TeamLeadStoreAssignmentEntity requireStoreAssignment(UUID teamLeadId, UUID storeId, boolean lock) {
        boolean activeStore = storeRepository.listActiveForTeamLead(teamLeadId).stream()
                .anyMatch(store -> store.getId().equals(storeId));
        if (!activeStore) throw new AuthApiException(404, "Store was not found for this Team Lead.");
        var assignment = lock
                ? assignmentRepository.findActiveTeamLeadForUpdate(storeId, teamLeadId)
                : assignmentRepository.findActiveTeamLead(storeId, teamLeadId);
        return assignment.orElseThrow(() -> new AuthApiException(404, "Team Lead assignment was not found."));
    }
    public List<RecruiterProgressResponseDTO> recruiterProgress(UUID teamLeadId, UUID recruiterId) {
        if (!assignmentRepository.isRecruiterAssignedToTeamLead(teamLeadId, recruiterId)) {
            throw new AuthApiException(404, "The Recruiter is not assigned to you.");
        }
        return progressRepository.listForTeamLead(teamLeadId, recruiterId).stream()
                .map(RecruiterProgressResponseDTO::from).toList();
    }

    private AssignmentResponseDTO toAssignment(RecruiterAssignmentEntity assignment,
            Map<UUID, UserResponseDTO> users) {
        UserResponseDTO user = users.get(assignment.getRecruiterUserId());
        return new AssignmentResponseDTO(assignment.getRecruiterUserId(), user == null ? null : user.email(),
                AppRole.RECRUITER, assignment.getAssignedAt());
    }
}



