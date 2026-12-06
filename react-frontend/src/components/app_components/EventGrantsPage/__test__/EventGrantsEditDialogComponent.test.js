import React from "react";
import { render, screen } from "@testing-library/react";

import EventGrantsEditDialogComponent from "../EventGrantsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders eventGrants edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <EventGrantsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("eventGrants-edit-dialog-component")).toBeInTheDocument();
});
