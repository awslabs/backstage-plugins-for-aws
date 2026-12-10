/**
 * Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License").
 * You may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *   http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import {
  ApiBlueprint,
  createFrontendModule,
  discoveryApiRef,
  fetchApiRef,
} from '@backstage/frontend-plugin-api';
import { costInsightsApiRef } from '@backstage-community/plugin-cost-insights';
import { catalogApiRef } from '@backstage/plugin-catalog-react';
import { CostExplorerClient } from './api';

// Overrides the community plugin's `api:cost-insights` extension with the
// AWS Cost Explorer implementation.
const costInsightsAwsApi = ApiBlueprint.make({
  params: defineParams =>
    defineParams({
      api: costInsightsApiRef,
      deps: {
        fetchApi: fetchApiRef,
        discoveryApi: discoveryApiRef,
        catalogApi: catalogApiRef,
      },
      factory: ({ discoveryApi, fetchApi, catalogApi }) =>
        new CostExplorerClient(discoveryApi, fetchApi, catalogApi),
    }),
});

/** @alpha */
export default createFrontendModule({
  pluginId: 'cost-insights',
  extensions: [costInsightsAwsApi],
});
