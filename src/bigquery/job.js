// Copyright 2024-2027 Pittica S.r.l.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/**
 * Indicates whether the given jobs has been done.
 *
 * @param {Array} jobs BigQuery jobs.
 * @returns {boolean} A value indicating whether the given jobs has been done.
 */
exports.jobDone = (jobs) => {
  let done = false

  jobs.forEach(({ status }) => {
    if (
      typeof status !== "undefined" &&
      typeof status.state !== "undefined" &&
      status.state.toUpperCase() === "DONE"
    ) {
      done = true
    }
  })

  return done
}

/**
 * Gets BigQuery load job default metadata.
 *
 * @param {object} fields Schema fields.
 * @param {string} location Dataset location.
 * @returns {JobLoadMetadata} BigQuery base metadata.
 */
exports.jobMetadata = (fields = null, location = "us-central1") => {
  const metadata = {
    sourceFormat: "CSV",
    skipLeadingRows: 1,
    autodetect: !fields,
    location,
    writeDisposition: "WRITE_APPEND",
    allowJaggedRows: true,
    allowQuotedNewlines: true,
  }

  if (fields) {
    metadata.schema = { fields }
  }

  return metadata
}
