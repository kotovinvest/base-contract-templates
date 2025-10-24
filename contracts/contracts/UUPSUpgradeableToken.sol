// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20Upgradeable} from "@openzeppelin/contracts-upgradeable/token/ERC20/ERC20Upgradeable.sol";
import {OwnableUpgradeable} from "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";
import {UUPSUpgradeable} from "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";
import {Initializable} from "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";

/**
 * @title UUPSUpgradeableToken
 * @notice ERC20 апгрейдируемый токен (UUPS). Инициализируется вместо конструктора.
 */
contract UUPSUpgradeableToken is Initializable, ERC20Upgradeable, OwnableUpgradeable, UUPSUpgradeable {
    /// @custom:oz-upgrades-unsafe-allow constructor
    constructor() {
        _disableInitializers();
    }

    function initialize(
        string memory name_,
        string memory symbol_,
        address initialOwner,
        uint256 initialSupply
    ) public initializer {
        __ERC20_init(name_, symbol_);
        __Ownable_init(initialOwner);
        __UUPSUpgradeable_init();

        if (initialSupply > 0) {
            _mint(initialOwner, initialSupply);
        }
    }

    function _authorizeUpgrade(address newImplementation) internal override onlyOwner {}
}
