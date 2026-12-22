package org.hr.recruitmen.automation.organization.controller;

import java.util.List;
import java.util.UUID;

import org.eclipse.microprofile.jwt.JsonWebToken;
import org.hr.recruitmen.automation.dto.UserResponseDTO;
import org.hr.recruitmen.automation.organization.dto.AssignmentRequest;
import org.hr.recruitmen.automation.organization.dto.AssignmentResponseDTO;
import org.hr.recruitmen.automation.organization.dto.RecruiterProgressResponseDTO;
import org.hr.recruitmen.automation.organization.dto.StoreResponseDTO;
import org.hr.recruitmen.automation.organization.service.TeamLeadMonitoringService;

import jakarta.annotation.security.RolesAllowed;
import jakarta.inject.Inject;
import jakarta.validation.Valid;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

@Path("/api/v1/team-lead")
@Produces(MediaType.APPLICATION_JSON)
@RolesAllowed("TEAM_LEAD")
public class TeamLeadMonitoringResource {
    @Inject TeamLeadMonitoringService monitoringService;
    @Inject JsonWebToken token;

    @GET
    @Path("/stores")
    public List<StoreResponseDTO> listStores() {
        return monitoringService.listStores(currentUserId());
    }

    @GET
    @Path("/recruiters")
    public List<AssignmentResponseDTO> listRecruiters() {
        return monitoringService.listRecruiters(currentUserId());
    }

    @GET
    @Path("/recruiters/{recruiterId}/progress")
    public List<RecruiterProgressResponseDTO> recruiterProgress(@PathParam("recruiterId") UUID recruiterId) {
        return monitoringService.recruiterProgress(currentUserId(), recruiterId);
    }

    @GET
    @Path("/stores/{storeId}/available-recruiters")
    public List<UserResponseDTO> availableRecruiters(@PathParam("storeId") UUID storeId) {
        return monitoringService.availableRecruiters(currentUserId(), storeId);
    }

    @GET
    @Path("/stores/{storeId}/recruiters")
    public List<AssignmentResponseDTO> storeRecruiters(@PathParam("storeId") UUID storeId) {
        return monitoringService.listStoreRecruiters(currentUserId(), storeId);
    }

    @POST
    @Path("/stores/{storeId}/recruiters")
    public AssignmentResponseDTO assignRecruiter(@PathParam("storeId") UUID storeId, @Valid AssignmentRequest request) {
        return monitoringService.assignRecruiter(currentUserId(), storeId, request);
    }

    private UUID currentUserId() { return UUID.fromString(token.getSubject()); }
}
