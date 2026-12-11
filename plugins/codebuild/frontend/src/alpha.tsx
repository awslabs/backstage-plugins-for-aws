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
  createFrontendPlugin,
  discoveryApiRef,
  fetchApiRef,
} from '@backstage/frontend-plugin-api';
import { convertLegacyRouteRef } from '@backstage/core-compat-api';
import { EntityCardBlueprint } from '@backstage/plugin-catalog-react/alpha';
import { AwsCodeBuildApiClient, awsCodeBuildApiRef } from './api';
import { isAwsCodeBuildAvailable } from './plugin';
import { rootRouteRef } from './routes';

const awsCodeBuildApi = ApiBlueprint.make({
  params: defineParams =>
    defineParams({
      api: awsCodeBuildApiRef,
      deps: { discoveryApi: discoveryApiRef, fetchApi: fetchApiRef },
      factory: ({ discoveryApi, fetchApi }) =>
        new AwsCodeBuildApiClient({ discoveryApi, fetchApi }),
    }),
});

const awsCodeBuildEntityCard = EntityCardBlueprint.make({
  params: {
    filter: isAwsCodeBuildAvailable,
    loader: () =>
      import('./components/CodeBuildProjectCard').then(m => (
        <m.CodeBuildProjectCard />
      )),
  },
});

/** @alpha */
export default createFrontendPlugin({
  pluginId: 'aws-codebuild',
  routes: {
    root: convertLegacyRouteRef(rootRouteRef),
  },
  extensions: [awsCodeBuildApi, awsCodeBuildEntityCard],
});
