package org.hr.recruitmen.automation.controller;

import java.util.List;

import org.hr.recruitmen.automation.dto.UserResponseDTO;
import org.hr.recruitmen.automation.service.SupabaseAuthService;
import org.hr.recruitmen.automation.security.AppRole;

import jakarta.annotation.security.RolesAllowed;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

@Path("/api/v1/admin")
@Produces(MediaType.APPLICATION_JSON)
@RolesAllowed("SUPER_ADMIN")
public class AdminRecruiterResource {
    @Inject
    SupabaseAuthService authService;

    @GET
    @Path("/recruiters")
    public List<UserResponseDTO> listRecruiters() {
        return authService.listRecruiters();
    }

    @GET
    @Path("/managers")
    public List<UserResponseDTO> listManagers() {
        return authService.listUsersByRole(AppRole.MANAGER);
    }
}