import React from "react";
import { render, screen } from "@testing-library/react";

import PartnerOrganizationsPage from "../PartnerOrganizationsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders partnerOrganizations page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <PartnerOrganizationsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("partnerOrganizations-datatable")).toBeInTheDocument();
    expect(screen.getByRole("partnerOrganizations-add-button")).toBeInTheDocument();
});
