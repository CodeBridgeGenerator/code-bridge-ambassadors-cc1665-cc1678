import React from "react";
import { render, screen } from "@testing-library/react";

import LicenseEnrollmentsPage from "../LicenseEnrollmentsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders licenseEnrollments page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <LicenseEnrollmentsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("licenseEnrollments-datatable")).toBeInTheDocument();
    expect(screen.getByRole("licenseEnrollments-add-button")).toBeInTheDocument();
});
