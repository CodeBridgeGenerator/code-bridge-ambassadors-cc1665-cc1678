import React from "react";
import { render, screen } from "@testing-library/react";

import LicenseEnrollmentsEditDialogComponent from "../LicenseEnrollmentsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders licenseEnrollments edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <LicenseEnrollmentsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("licenseEnrollments-edit-dialog-component")).toBeInTheDocument();
});
