import React from "react";
import { render, screen } from "@testing-library/react";

import SponsorshipsEditDialogComponent from "../SponsorshipsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders sponsorships edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <SponsorshipsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("sponsorships-edit-dialog-component")).toBeInTheDocument();
});
