import React from "react";
import { render, screen } from "@testing-library/react";

import PartnerOrganizationsEditDialogComponent from "../PartnerOrganizationsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders partnerOrganizations edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <PartnerOrganizationsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("partnerOrganizations-edit-dialog-component")).toBeInTheDocument();
});
