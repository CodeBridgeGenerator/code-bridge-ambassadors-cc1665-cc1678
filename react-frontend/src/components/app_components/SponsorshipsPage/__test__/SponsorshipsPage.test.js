import React from "react";
import { render, screen } from "@testing-library/react";

import SponsorshipsPage from "../SponsorshipsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders sponsorships page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <SponsorshipsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("sponsorships-datatable")).toBeInTheDocument();
    expect(screen.getByRole("sponsorships-add-button")).toBeInTheDocument();
});
