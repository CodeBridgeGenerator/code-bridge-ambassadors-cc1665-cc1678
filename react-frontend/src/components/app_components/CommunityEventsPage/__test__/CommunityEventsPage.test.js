import React from "react";
import { render, screen } from "@testing-library/react";

import CommunityEventsPage from "../CommunityEventsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders communityEvents page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <CommunityEventsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("communityEvents-datatable")).toBeInTheDocument();
    expect(screen.getByRole("communityEvents-add-button")).toBeInTheDocument();
});
