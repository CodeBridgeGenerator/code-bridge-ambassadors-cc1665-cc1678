import React from "react";
import { render, screen } from "@testing-library/react";

import PartnerOrganizationsCreateDialogComponent from "../PartnerOrganizationsCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders partnerOrganizations create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <PartnerOrganizationsCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("partnerOrganizations-create-dialog-component")).toBeInTheDocument();
});
