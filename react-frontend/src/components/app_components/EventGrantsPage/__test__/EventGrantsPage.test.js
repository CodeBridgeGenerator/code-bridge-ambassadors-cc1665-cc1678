import React from "react";
import { render, screen } from "@testing-library/react";

import EventGrantsPage from "../EventGrantsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders eventGrants page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <EventGrantsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("eventGrants-datatable")).toBeInTheDocument();
    expect(screen.getByRole("eventGrants-add-button")).toBeInTheDocument();
});
