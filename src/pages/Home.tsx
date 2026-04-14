import { Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import { GuessTheNumber } from "../components/GuessTheNumber"
import { labPrefix } from "../contracts/util"
import styles from "./Home.module.css"

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div>
			<h1>Optima Profiler for Soroban Wasm analysis</h1>

			<p>
				Optima Profiler is a starter repo for building static analysis tooling
				that inspects compiled WebAssembly, flags inefficient XDR encoding, and
				recommends struct reordering to reduce Soroban fees.{" "}
				<Link
					to="https://developers.stellar.org/docs/build/smart-contracts"
					className="Link Link--primary"
					target="_blank"
				>
					Soroban docs
				</Link>
			</p>
		</div>

		<Card>
			<h2>
				<Icon.File06 size="lg" />
				What this starter sets up
			</h2>

			<p>
				The scaffold remains functional, so you can keep using the built-in
				explorer routes while the analysis engine grows around them.
			</p>

			<ul>
				<li>Use the debug routes to inspect contract and transaction flows.</li>
				<li>Keep the generated contract clients available for local iteration.</li>
				<li>Document heuristics, cost-model assumptions, and test cases early.</li>
			</ul>

			<p>
				<strong>Scaffold check:</strong> the sample contract UI still works and
				can be used to confirm the environment is wired correctly.
			</p>

			<GuessTheNumber />
		</Card>

		<Card>
			<h2>
				<Icon.Code02 size="lg" />
				Contribution focus
			</h2>

			<ol>
				<li>
					Write new Wasm analysis heuristics with clear inputs and cost impact.
				</li>
				<li>
					Build gas-optimization test suites that prove the heuristic helps.
				</li>
				<li>
					Add documentation that explains Soroban cost models and tradeoffs.
				</li>
				<li>
					Keep every issue scoped so it can ship in one focused review cycle.
				</li>
			</ol>

			<p>
				Use the{" "}
				<Link to="/debug" className="Link Link--primary">
					Contract Explorer
				</Link>{" "}
				or the{" "}
				<Link to={labPrefix()} className="Link Link--primary">
					Transaction Explorer
				</Link>{" "}
				while the analysis pipeline takes shape.
			</p>
		</Card>

		<section>
			<Card>
				<Icon.Code02 size="lg" />
				<p>
					Use the
					<Link to="/debug" className="Link Link--primary">
						Contract Explorer
					</Link>
					to inspect contract behavior during local iteration.
				</p>
			</Card>

			<Card>
				<Icon.SearchLg size="lg" />
				<p>
					Browse local transactions with the
					<Link to={labPrefix()} className="Link Link--primary">
						Transaction Explorer
					</Link>
					and compare observed costs against your heuristic notes.
				</p>
			</Card>
		</section>
	</div>
)

export default Home
